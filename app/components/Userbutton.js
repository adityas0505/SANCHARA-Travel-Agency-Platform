"use client";

import React from 'react';
import Link from 'next/link';

export default function Userbutton() {
  return (
    <Link href="/sign-in">
      <button className="user-button" style={{ marginLeft: '10px' }}>
        User
      </button>
    </Link>
  );
}
