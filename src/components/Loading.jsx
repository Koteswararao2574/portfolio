/* Loading.jsx — full-screen intro animation */
import React from 'react';

export default function Loading() {
  return (
    <div className="loading-screen">
      <div className="loading-logo">KN</div>
      <div className="loading-bar">
        <div className="loading-bar-fill" />
      </div>
    </div>
  );
}
