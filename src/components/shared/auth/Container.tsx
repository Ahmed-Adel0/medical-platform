import React, { Children, ReactNode } from 'react'

type Props = {
    children: ReactNode;
    className?: string;
}
function Container({ children, className = '' }: Props) {
    return (
        <section className="relative z-10 w-full max-w-2xl w-full mx-auto flex flex-col justify-center flex justify-center items-center">
            <div className={`${className} w-full  p-8 sm:p-10 space-y-7`}>
                {children}
            </div>
        </section>
    )
}

export default Container
