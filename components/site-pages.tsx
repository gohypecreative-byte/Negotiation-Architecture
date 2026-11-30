"use client";

import { SiteShell } from "./site-shell";
import { AboutProfile } from "./about-profile";
import { ProgramsContent, ContactContent } from "./editorial-pages";
import { MethodologyContent } from "./methodology-content";

export function AboutPage() {
  return <SiteShell><AboutProfile /></SiteShell>;
}
export function MethodologyPage() {
  return <SiteShell><MethodologyContent /></SiteShell>;
}
export function ProgramsPage() {
  return <SiteShell><ProgramsContent /></SiteShell>;
}
export function ContactPage() {
  return <SiteShell><ContactContent /></SiteShell>;
}
