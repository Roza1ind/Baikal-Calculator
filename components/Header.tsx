import Link from 'next/link';

export default function Header() {
    return(
        <header className=''>
            <Link href="/" className="flex items-center gap-2">
                <div className='w-10 h-10 rounded-full bg-[#5999e2] flex items-center justify-center'>
                    <span className='text-amber-'></span>
                </div>
            </Link>
        </header>
    )
}