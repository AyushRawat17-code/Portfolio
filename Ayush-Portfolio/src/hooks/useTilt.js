import { useEffect } from "react";

const useTilt = (ref) => {
    const maxTilt = 15;
    const perspective = 1000;
    const easing = "cubic-bezier(.03,.98,.52,.99)";
    const speed = 400;
    const scale = 1.05;

    useEffect(() => {
        const card = ref.current;
        if (!card) return;

        const update = (event) => {
            const rect = card.getBoundingClientRect();
            const halfWidth = rect.width / 2;
            const halfHeight = rect.height / 2;
            const centerX = rect.left + halfWidth;
            const centerY = rect.top + halfHeight;
            const mouseX = event.clientX - centerX;
            const mouseY = event.clientY - centerY;

            const rotateY = ((-maxTilt / halfWidth) * mouseX).toFixed(2);
            const rotateX = ((maxTilt / halfHeight) * mouseY).toFixed(2);

            card.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
        };

        const reset = () => {
            card.style.transition = `transform ${speed}ms ${easing}`;
            card.style.transform = `perspective(${perspective}px) rotateX(0) rotateY(0) scale(1)`;
        };

        card.addEventListener("mousemove", update);
        card.addEventListener("mouseleave", reset);

        return () => {
            card.removeEventListener("mousemove", update);
            card.removeEventListener("mouseleave", reset);
        };
    }, [ref]); // Run effect when ref changes
};

export default useTilt;
