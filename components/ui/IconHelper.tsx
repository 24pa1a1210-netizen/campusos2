"use client";

import React from "react";
import * as Icons from "lucide-react";

interface IconHelperProps {
  name: string;
  className?: string;
}

export function IconHelper({ name, className = "w-5 h-5" }: IconHelperProps) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}
