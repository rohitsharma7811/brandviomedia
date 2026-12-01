"use client";

import dynamic from "next/dynamic";

// three.js is large; load it after the page text so the hero paints fast
export default dynamic(() => import("./Globe"), { ssr: false });
