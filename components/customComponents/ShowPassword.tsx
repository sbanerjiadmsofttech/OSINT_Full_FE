"use client"
import { Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react'

const ShowPassword = ({ password }: { password: string }) => {
    const [show, setShow] = useState(false);
    return (
        <div className="flex items-center gap-2 text-white py-3 rounded-md w-fit">
            <button onClick={() => setShow(!show)}>
                {show ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
            {
                show ? (
                    <span className="text-sm text-white">{password}</span>
                ) : (
                    <span className="text-xs text-white/50">&#9733;&#9733;&#9733;&#9733;</span>
                )
            }
        </div>
    );
};

export default ShowPassword;