"use client";

import React from 'react';
import SmoothScrolling from '@/public_web/components/SmoothScrolling';
import { PublicLayout } from '@/layouts/PublicLayout';

export default function PublicRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScrolling>
      <PublicLayout>{children}</PublicLayout>
    </SmoothScrolling>
  );
}
