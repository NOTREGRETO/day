import React, { useEffect, useState } from 'react';

const FloatingHeartBackground = () => {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        const createHeart = () => {
            const id = Math.random().toString(36).substr(2, 9);
            const left = Math.random() * 100; // Random horizontal position
            const duration = Math.random() * 5 + 5; // Random duration between 5s and 10s
            const size = Math.random() * 20 + 10; // Random size between 10px and 30px
            
            const newHeart = {
                id,
                left,
                duration,
                size,
                delay: Math.random() * 5,
            };

            setHearts((prev) => [...prev, newHeart]);

            // Remove heart after it floats up (duration + delay)
            setTimeout(() => {
                setHearts((prev) => prev.filter((h) => h.id !== id));
            }, (duration + newHeart.delay) * 1000);
        };

        const interval = setInterval(createHeart, 500); // Create a new heart every 500ms

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-20">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute bottom-[-50px] text-pink-300 opacity-50"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animation: `floatUp ${heart.duration}s linear ${heart.delay}s forwards`,
                    }}
                >
                    ❤️
                </div>
            ))}
            <style jsx>{`
                @keyframes floatUp {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 0.5;
                    }
                    100% {
                        transform: translateY(-110vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    );
};

export default FloatingHeartBackground;
