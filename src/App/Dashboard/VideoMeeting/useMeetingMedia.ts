import { useCallback, useRef, useState } from "react";

type MediaError = {
    message: string;
};

function describeMediaError(error: unknown): string {
    if (error instanceof DOMException && error.name === "NotAllowedError") {
        return "Camera and microphone access was denied. Allow access in your browser settings, or continue without a preview.";
    }
    if (error instanceof Error && error.name === "NotFoundError") {
        return "No camera or microphone was found. You can still use meeting chat and controls.";
    }
    if (error instanceof Error) {
        return `Could not access your camera or microphone: ${error.message}`;
    }
    return "Could not access your camera or microphone.";
}

function describeScreenShareError(error: unknown): string {
    if (error instanceof DOMException && error.name === "NotAllowedError") {
        return "Screen sharing permission was denied. Allow screen sharing and try again.";
    }
    if (error instanceof Error && error.name === "NotFoundError") {
        return "No screen or window is available to share.";
    }
    if (error instanceof Error) {
        return `Could not start screen sharing: ${error.message}`;
    }
    return "Could not start screen sharing.";
}

export function useMeetingMedia() {
    const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
    const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isScreenShareLoading, setIsScreenShareLoading] = useState(false);
    const [isMicrophoneEnabled, setIsMicrophoneEnabled] = useState(true);
    const [isCameraEnabled, setIsCameraEnabled] = useState(true);
    const [error, setError] = useState<MediaError | null>(null);
    const cameraStreamRef = useRef<MediaStream | null>(null);
    const screenStreamRef = useRef<MediaStream | null>(null);
    const requestIdRef = useRef(0);
    const screenRequestIdRef = useRef(0);
    const microphoneEnabledRef = useRef(true);
    const cameraEnabledRef = useRef(true);

    const startMedia = useCallback(async (): Promise<void> => {
        if (cameraStreamRef.current) {
            return;
        }

        const requestId = ++requestIdRef.current;
        setIsLoading(true);
        setError(null);
        try {
            const mediaDevices = navigator.mediaDevices;
            if (!mediaDevices || typeof mediaDevices.getUserMedia !== "function") {
                throw new Error("This browser does not support camera or microphone access.");
            }

            const stream = await mediaDevices.getUserMedia({ audio: true, video: true });
            if (requestId !== requestIdRef.current) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }
            cameraStreamRef.current = stream;
            stream.getAudioTracks().forEach((track) => {
                track.enabled = microphoneEnabledRef.current;
            });
            stream.getVideoTracks().forEach((track) => {
                track.enabled = cameraEnabledRef.current;
            });
            setCameraStream(stream);
        } catch (mediaError) {
            if (requestId === requestIdRef.current) {
                setError({ message: describeMediaError(mediaError) });
            }
        } finally {
            if (requestId === requestIdRef.current) {
                setIsLoading(false);
            }
        }
    }, []);

    const toggleMicrophone = useCallback(() => {
        setIsMicrophoneEnabled((enabled) => {
            const nextEnabled = !enabled;
            microphoneEnabledRef.current = nextEnabled;
            cameraStreamRef.current?.getAudioTracks().forEach((track) => {
                track.enabled = nextEnabled;
            });
            return nextEnabled;
        });
    }, []);

    const toggleCamera = useCallback(() => {
        setIsCameraEnabled((enabled) => {
            const nextEnabled = !enabled;
            cameraEnabledRef.current = nextEnabled;
            cameraStreamRef.current?.getVideoTracks().forEach((track) => {
                track.enabled = nextEnabled;
            });
            return nextEnabled;
        });
    }, []);

    const stopScreenShare = useCallback(() => {
        screenStreamRef.current?.getTracks().forEach((track) => track.stop());
        screenStreamRef.current = null;
        setScreenStream(null);
    }, []);

    const toggleScreenShare = useCallback(async (): Promise<void> => {
        if (screenStreamRef.current) {
            screenRequestIdRef.current += 1;
            stopScreenShare();
            return;
        }
        const getDisplayMedia = navigator.mediaDevices?.getDisplayMedia;
        if (typeof getDisplayMedia !== "function") {
            setError({ message: "Screen sharing is not supported by this browser." });
            return;
        }

        setError(null);
        const requestId = ++screenRequestIdRef.current;
        setIsScreenShareLoading(true);
        try {
            const stream = await getDisplayMedia.call(navigator.mediaDevices, { video: true });
            if (requestId !== screenRequestIdRef.current) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }
            screenStreamRef.current = stream;
            setScreenStream(stream);
            stream.getVideoTracks().forEach((track) => {
                track.addEventListener("ended", () => {
                    if (screenStreamRef.current === stream) {
                        screenStreamRef.current = null;
                        setScreenStream(null);
                    }
                }, { once: true });
            });
        } catch (mediaError) {
            if (requestId === screenRequestIdRef.current) {
                setError({ message: describeScreenShareError(mediaError) });
            }
        } finally {
            if (requestId === screenRequestIdRef.current) {
                setIsScreenShareLoading(false);
            }
        }
    }, [stopScreenShare]);

    const stopMedia = useCallback(() => {
        requestIdRef.current += 1;
        screenRequestIdRef.current += 1;
        screenStreamRef.current?.getTracks().forEach((track) => track.stop());
        cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
        screenStreamRef.current = null;
        cameraStreamRef.current = null;
        setScreenStream(null);
        setCameraStream(null);
        setIsLoading(false);
        setIsScreenShareLoading(false);
        setIsMicrophoneEnabled(true);
        setIsCameraEnabled(true);
        microphoneEnabledRef.current = true;
        cameraEnabledRef.current = true;
        setError(null);
    }, []);

    return {
        cameraStream,
        videoStream: screenStream ?? cameraStream,
        isScreenSharing: screenStream !== null,
        isLoading,
        isScreenShareLoading,
        isMicrophoneEnabled,
        isCameraEnabled,
        error,
        startMedia,
        toggleMicrophone,
        toggleCamera,
        toggleScreenShare,
        stopMedia,
    };
}
