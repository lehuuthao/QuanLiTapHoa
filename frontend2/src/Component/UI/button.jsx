import * as React from 'react';
import { cn } from '../../../lib/cn';
import {cva} from 'class-variance-authority';


export const buttonVariant = cva("inline-flex items-center justify-center transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    intent: {
      primary: [
        "bg-theme-600",
        "text-theme-50",
        "hover:bg-theme-500",
        "active:bg-theme-700",
        "focus-visible:bg-theme-600",
        "disabled:bg-theme-50",
        "disabled:bg-theme-200",
        "disabled:text-theme-400",
      ],

      secondary: [
        "bg-theme-base",
        "text-theme-600",
        "border-2",
        "border-theme-600",
        "hover:bg-theme-50",
        "active:bg-theme-200",
        "disabled:bg-theme-base",
        "disabled:border-theme-200",
        "disabled:text-theme-400",
      ], 

      tertiary: [
        "bg-theme-base",
        "text-theme-600",
        "hover:bg-theme-50",
        "active:bg-theme-100",
        "disabled:bg-theme-base",
        "disabled:border-theme-200",
        "disabled:text-theme-400",
      ]
    },

    size:{
    small:[
      "text-xs",
      "px-2",
      "py-1",
      "rounded-sm"  
    ],

    medium: [
        "text-sm",
        "px-3",
        "py-2",
        "rounded-md"
      ],
     large: [
        "text-base",
        "px-4",
        "py-3",
        "rounded-lg"
      ]
    },
  },

 
  defaultVariants: {
    intent: "primary",
    size: "medium"
  }

  
});

const Button = React.forwardRef(({ className, intent, size, ...props }, ref) => {
 return (
  <button
   ref={ref}
   className={cn(buttonVariant({ intent, size, className}))}
   {...props}
  />
 );
});

Button.displayName = "Button";
export default Button;


