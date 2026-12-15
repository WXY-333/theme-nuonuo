/* Copyright (c) 2026 Serenity and Wangxinyang. SPDX-License-Identifier: GPL-3.0-only */
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import ThemeApp from './app/ThemeApp.jsx';
import './styles/main.css';
const root = document.getElementById('root');
if (root)
  createRoot(root).render(
    <React.StrictMode>
      <ThemeApp />
    </React.StrictMode>,
  );
