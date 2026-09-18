
import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/useTheme';
import { useIsMobile } from '../../hooks/use-mobile';
import {
  HomeIcon,
  UserIcon,
  Moon,
  Sun,
  Github,
  Linkedin,
  X,
  Mail,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { color } from 'framer-motion';

const Icons = {
  email: (props: React.HTMLAttributes<SVGElement>) => <Mail {...props} />,
  linkedin: (props: React.HTMLAttributes<SVGElement>) => <Linkedin {...props} />,
  x: (props: React.HTMLAttributes<SVGElement>) => <X {...props} />,
  github: (props: React.HTMLAttributes<SVGElement>) => <Github {...props} />,
};

const DATA = {
  navbar: [
    { to: "/", icon: HomeIcon, label: "Home" },
    { to: "/about", icon: UserIcon, label: "About" },
  ],
  contact: {
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/AyushRawat17-code",
        icon: Icons.github,
        target: "_blank",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ayush-rawat-1luf7/",
        icon: Icons.linkedin,
        target: "_blank",
      },
      X: {
        name: "X",
        url: "https://x.com/Ayushrawat_17",
        icon: Icons.x,
        target: "_blank",
      },
      Contact: {
        name: "Send Email",
        url: "/contact",
        icon: Icons.email,
        target: "_self",
      },
    },
  },
};

const Navigation: React.FC = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const isMobile = useIsMobile();

  return (
    <div className={`fixed top-4 z-50 ${isMobile?'left-1/2 transform -translate-x-1/2':'right-4'} ${darkMode?'text-slate-300':'text-slate-950'}`}>
      <TooltipProvider>
        <Dock
          direction="middle"
          className="flex items-center gap-1"
          iconSize={isMobile ? 28 : 36}
          iconMagnification={isMobile ? 28 : 48}
          iconDistance={isMobile ? 0 : 120}
          
        >
          {DATA.navbar.map((item) => (
            <DockIcon key={item.label} className="p-0.5">
              <Tooltip>
                <TooltipTrigger>
                  <Link
                    to={item.to}
                    aria-label={item.label}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-6 md:size-7 rounded-full"
                    )}
                  >
                    <item.icon className="size-3 md:size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}

          <div className="h-3 md:h-4">
            <Separator orientation="vertical" />
          </div>

          {Object.entries(DATA.contact.social).map(([name, social]) => (
            <DockIcon key={name} className="p-0.5 ">
              <Tooltip>
                <TooltipTrigger>
                  {social.target === "_self" ? (
                    <Link
                      to={social.url}
                      aria-label={social.name}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "size-6 md:size-7 rounded-full"
                      )}
                    >
                      <social.icon className="size-3 md:size-4" />
                    </Link>
                  ) : (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "size-6 md:size-7 rounded-full"
                      )}
                    >
                      <social.icon className="size-3 md:size-4" />
                    </a>
                  )}
                </TooltipTrigger>
                <TooltipContent>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}

          <div className="h-3 md:h-4">
            <Separator orientation="vertical" />
          </div>

          <DockIcon className="p-0.5">
            <Tooltip>
              <TooltipTrigger>
                <button
                  onClick={toggleDarkMode}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-6 md:size-7 rounded-full"
                  )}
                  aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                  {darkMode ? (
                    <Sun className="size-3 md:size-4" />
                  ) : (
                    <Moon className="size-3 md:size-4" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{darkMode ? "Light Mode" : "Dark Mode"}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        </Dock>
      </TooltipProvider>
    </div>
  );
};

export default Navigation;
