'use client';
import { Printer } from 'lucide-react';
export default function Print() {
  return <button type="button" className="btn" onClick={() => window.print()}><Printer size={20} aria-hidden="true" />Printează sau salvează PDF</button>;
}
