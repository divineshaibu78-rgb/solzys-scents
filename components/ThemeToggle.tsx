'use client';
import {useTheme} from 'next-themes';import {useEffect,useState} from 'react';
export default function ThemeToggle(){const {theme,setTheme}=useTheme();const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);return <button aria-label="Toggle colour theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="min-h-11 min-w-11 border hairline grid place-items-center text-lg" title="Toggle theme">{ready?(theme==='dark'?'☼':'◐'):'◐'}</button>}
