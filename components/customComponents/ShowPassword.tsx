"use client"
import { Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react'

const ShowPassword = ({ password }: { password: string }) => {
    const [show, setShow] = useState(false);
    return (
        <div className="flex items-center gap-2 text-[--theme-text] py-3 rounded-md w-fit">
            <button onClick={() => setShow(!show)}>
                {show ? <Eye size={16} className="text-[--theme-text-secondary]" /> : <EyeOff size={16} className="text-[--theme-text]" />}
            </button>
            {
                show ? (
                    <span className="text-sm text-[--theme-text]">{password}</span>
                ) : (
                    <span className="text-xs text-[--theme-text-secondary]">&#9733;&#9733;&#9733;&#9733;</span>
                )
            }
        </div>
    );
};

export default ShowPassword;