import { useState, useEffect } from 'react';

function getBrowserVisibilityProp() {
    if (typeof document.hidden !== 'undefined') {
        return 'visibilitychange';
    } else if (typeof document.msHidden !== 'undefined') {
        return 'msvisibilitychange';
    } else if (typeof document.webkitHidden !== 'undefined') {
        return 'webkitvisibilitychange';
    }
    return 'visibilitychange';
}

function getIsDocumentHidden() {
    if (typeof document.hidden !== 'undefined') {
        return document.hidden;
    } else if (typeof document.msHidden !== 'undefined') {
        return document.msHidden;
    } else if (typeof document.webkitHidden !== 'undefined') {
        return document.webkitHidden;
    }
    return false;
}

export function usePageVisibility() {
    const [isVisible, setIsVisible] = useState(!getIsDocumentHidden());
    const onVisibilityChange = () => setIsVisible(!getIsDocumentHidden());

    useEffect(() => {
        const visibilityChange = getBrowserVisibilityProp();

        document.addEventListener(visibilityChange, onVisibilityChange, false);

        return () => {
            document.removeEventListener(visibilityChange, onVisibilityChange);
        };
    });

    return isVisible;
}