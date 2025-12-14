import React from 'react'
import {
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from '@clerk/nextjs'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import Link from 'next/link'
import Image from 'next/image'
import { Button } from './ui/button'
import { ChevronDown, FileText, GraduationCap, LayoutDashboard, LucidePenBox, PenBox, PenBoxIcon, StarsIcon } from 'lucide-react'
import { checkUser } from '@/lib/inngest/checkUser'


const Header = async () => {
    await checkUser();
    return (
        <header className='fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 `supports-backdrop-filter:bg-background/60`' >
            <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
                <Link href="/">
                    <Image src="/logo.png" alt="SensAI Logo" width={200} height={60}
                        className='h-12 py-1 w-auto object-contain' />
                </Link>
                <div className='flex items-center space-x-2 md:space-x-4 lg:space-x-6'>
                    <SignedIn>
                        <Link href={"/dashboard"}>
                            <Button variant={"outline"}>
                                <LayoutDashboard className='h-4 w-4 ' />
                                <span className='hidden md:block lg:block'>  Industry Insights</span>
                            </Button>
                        </Link>
                  
                      <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button>
                        <StarsIcon className='h-4 w-4 ' />
                        <span className='hidden md:block lg:block'> Growth Tools </span>
                        <ChevronDown className='h-4 w-4' />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <Link href={"/resume"} className='flex items-center gap-2 '>
                            <FileText className='h-4 w-4 mr-2' />
                            <span>Resume Builder</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <Link href={"/ai-cover-letter"} className='flex items-center gap-2 '>
                            <PenBoxIcon className='h-4 w-4 mr-2' />
                            <span>Cover Letter </span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <Link href={"/interview"} className='flex items-center gap-2 '>
                            <GraduationCap className='h-4 w-4 mr-2' />
                            <span>Interview Prep</span>
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
              </SignedIn>
              <SignedOut>
                <SignInButton>
                    <Button variant={"outline"}>
                        Sign In
                    </Button>
                </SignInButton>
                <SignUpButton>
                    <Button >
                        Sign Up
                    </Button>
                </SignUpButton>
            </SignedOut>
            <SignedIn>
                <UserButton
                appearance={{
                    elements: {
                        userButtonAvatarBox: "w-18 h-18 md:w-18 md:h-18",
                        userButtonPopoverCard: "shadow-xl",
                        userPreviewMainIdentifier: "font-semibold",
                    },
                }}
                afterSignOutUrl='/'
                />
            </SignedIn>
          
                </div>
            </nav>
          
        </header>
    )
}

export default Header