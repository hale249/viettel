"use client";
import { useEffect, useState } from "react";

interface Props {
  html: string;
  css: string;
}

export default function GrapesRenderer({ html, css }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="grapes-content">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
