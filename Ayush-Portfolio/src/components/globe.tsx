import Globe from "globe.gl";
import { useEffect, useRef } from "react";

const GlobeComponent = () => {
    const globeContainerRef = useRef<HTMLDivElement | null>(null);
    const globeInstanceRef = useRef<any>(null);

    useEffect(() => {
        if (!globeContainerRef.current || globeInstanceRef.current) return; // Prevent multiple initializations

        // Proper way to instantiate Globe
        const globe = new (Globe as any)(globeContainerRef.current);

        // Customize the globe appearance
        globe
            .width(300) // Make the globe smaller
            .height(300)
            .backgroundColor("rgba(0,0,0,0)") // Transparent background
            .globeImageUrl("//unpkg.com/three-globe/example/img/earth-night.jpg") // Monochromatic style
            .bumpImageUrl(null) // No surface texture
            .showAtmosphere(false) // Disable atmosphere glow
            .pointOfView({ lat: 20.5937, lng: 78.9629, altitude: 2 }); // Focus on India

        globeInstanceRef.current = globe; // Store instance

    }, []);

    return <div ref={globeContainerRef} className="flex justify-center items-center"></div>;
};

export default GlobeComponent;
