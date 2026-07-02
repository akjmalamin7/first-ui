import { clsx, type ClassValue } from 'clsx';
import React from 'react';
import { twMerge } from 'tailwind-merge';

// ক্লাসের কনফ্লিক্ট দূর করার জন্য একটি হেল্পার ফাংশন
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// প্রপসের টাইপ ডেফিনিশন (TypeScript Interface)
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'fill' | 'outline' | 'plain' | 'link';
  color?: 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'white' | 'blue';
  size?: 'xs' | 'sm' | 'md' | 'lg' | string; // responsive ক্লাসের জন্য string সাপোর্ট রাখা হয়েছে
  block?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'fill', color = 'primary', size = 'md', block = false, icon, children, ...props }, ref) => {

    // ১. বেস বা ডিফল্ট স্টাইলস
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

    // ২. কালার এবং ভ্যারিয়েন্ট ম্যাপিং (Tailwind Classes)
    const variants = {
      fill: {
        primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
        secondary: 'bg-slate-600 text-white hover:bg-slate-700',
        success: 'bg-emerald-600 text-white hover:bg-emerald-700',
        info: 'bg-sky-500 text-white hover:bg-sky-600',
        warning: 'bg-amber-500 text-black hover:bg-amber-600',
        danger: 'bg-rose-600 text-white hover:bg-rose-700',
        white: 'bg-white text-slate-900 hover:bg-slate-100 border border-slate-200',
        blue: 'bg-blue-600 text-white hover:bg-blue-700',
      },
      solid: {
        primary: 'bg-indigo-900 text-indigo-100 hover:bg-indigo-950',
        secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-900',
        success: 'bg-emerald-900 text-emerald-100 hover:bg-emerald-950',
        info: 'bg-sky-900 text-sky-100 hover:bg-sky-950',
        warning: 'bg-amber-900 text-amber-100 hover:bg-amber-950',
        danger: 'bg-rose-900 text-rose-100 hover:bg-rose-950',
        white: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
        blue: 'bg-blue-900 text-blue-100 hover:bg-blue-950',
      },
      outline: {
        primary: 'border border-indigo-600 text-indigo-600 hover:bg-indigo-50',
        secondary: 'border border-slate-600 text-slate-600 hover:bg-slate-50',
        success: 'border border-emerald-600 text-emerald-600 hover:bg-emerald-50',
        info: 'border border-sky-500 text-sky-500 hover:bg-sky-50',
        warning: 'border border-amber-500 text-amber-600 hover:bg-amber-50',
        danger: 'border border-rose-600 text-rose-600 hover:bg-rose-50',
        white: 'border border-slate-300 text-slate-700 hover:bg-slate-50',
        blue: 'border border-blue-600 text-blue-600 hover:bg-blue-50',
      },
      plain: {
        primary: 'text-indigo-600 hover:bg-indigo-50',
        secondary: 'text-slate-600 hover:bg-slate-100',
        success: 'text-emerald-600 hover:bg-emerald-50',
        info: 'text-sky-500 hover:bg-sky-50',
        warning: 'text-amber-600 hover:bg-amber-50',
        danger: 'text-rose-600 hover:bg-rose-50',
        white: 'text-slate-500 hover:bg-slate-100',
        blue: 'text-blue-600 hover:bg-blue-50',
      },
      link: {
        primary: 'text-indigo-600 underline-offset-4 hover:underline p-0',
        secondary: 'text-slate-600 underline-offset-4 hover:underline p-0',
        success: 'text-emerald-600 underline-offset-4 hover:underline p-0',
        info: 'text-sky-500 underline-offset-4 hover:underline p-0',
        warning: 'text-amber-600 underline-offset-4 hover:underline p-0',
        danger: 'text-rose-600 underline-offset-4 hover:underline p-0',
        white: 'text-slate-800 underline-offset-4 hover:underline p-0',
        blue: 'text-blue-600 underline-offset-4 hover:underline p-0',
      }
    };

    // ৩. ফিক্সড সাইজ ম্যাপিং (যদি সাধারণ স্ট্রিং পাস করা হয়)
    const sizes: Record<string, string> = {
      xs: 'px-2 py-1 text-xs gap-1',
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-4 py-2 text-base gap-2',
      lg: 'px-5 py-2.5 text-lg gap-2',
    };

    // যদি সাইজ প্রপ্সে "md" বা "lg" এর বদলে Tailwind রেসপন্সিভ ক্লাস পাঠানো হয় (যেমন: "sm:text-lg md:px-6")
    const currentSize = sizes[size] || size;

    return (
      <button
        ref= { ref }
    className = {
      cn(
        baseStyles,
        variants[variant]?.[color],
        variant !== 'link' && currentSize, // লিংক ভ্যারিয়েন্ট হলে প্যাডিং লাগবে না
      block ? 'w-full' : 'w-auto',
      className // বাইরের কোনো কাস্টম ক্লাস থাকলে সেটা মার্জ করার জন্য
        )}
{...props }
      >
  { icon && <span className="inline-flex shrink-0" > { icon } </span>}
{ children }
</button>
    );
  }
);

Button.displayName = 'Button';
export default Button;