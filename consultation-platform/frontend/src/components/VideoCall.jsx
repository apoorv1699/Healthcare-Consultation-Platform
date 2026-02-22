import React, { useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const VideoCall = () => {
    const { meetingId } = useParams();
    const jitsiContainerRef = useRef(null);

    useEffect(() => {
        const domain = "meet.jit.si";
        const options = {
            roomName: meetingId,
            width: "100%",
            height: "100%",
            parentNode: jitsiContainerRef.current,
            // configOverwrite: { startWithAudioMuted: true },
            // interfaceConfigOverwrite: { FILM_STRIP_ONLY: false },
        };

        const api = new window.JitsiMeetExternalAPI(domain, options);

        return () => api.dispose();
    }, [meetingId]);

    return (
        <div style={{ height: "100vh", width: "100vw", backgroundColor: "black" }}>
            <div ref={jitsiContainerRef} style={{ height: "100%", width: "100%" }} />
        </div>
    );
};

export default VideoCall;
