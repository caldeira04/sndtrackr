import React from "react";

function PlayBtn() {
    return (
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="-translate-y-4 hover:opacity-80 transition-opacity duration-200">
            <g filter="url(#filter0_d_20_331)">
                <circle cx="49.8087" cy="50.0585" r="34.5" fill="#00FFFF" />
            </g>
            <path d="M61.8087 48.768C63.142 49.5378 63.142 51.4623 61.8087 52.2321L45.3087 61.7583C43.9753 62.5281 42.3087 61.5659 42.3087 60.0263V40.9737C42.3087 39.4341 43.9753 38.4719 45.3087 39.2417L61.8087 48.768Z" fill="black" />
            <defs>
                <filter id="filter0_d_20_331" x="0.308655" y="0.558533" width="99" height="99" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset />
                    <feGaussianBlur stdDeviation="7.5" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_20_331" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_20_331" result="shape" />
                </filter>
            </defs>
        </svg>
    )
}

export default const PlayButtonWrapper = React.forwardRef<
    HTMLSpanElement,
    React.HTMLAttributes<HTMLSpanElement>
>(({ ...props }, ref) => (
    <span ref={ref} {...props}>
        <PlayBtn />
    </span>
));

