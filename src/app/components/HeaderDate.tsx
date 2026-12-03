"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => { };
const getDate = () =>
    new Date().toLocaleDateString("bn-BD", {
        dateStyle: "full",
    });
const getServerDate = () => "";

export default function HeaderDate() {
    const date = useSyncExternalStore(subscribe, getDate, getServerDate);

    return <time>{date || "…"}</time>;
}
