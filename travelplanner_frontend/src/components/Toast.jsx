import React from 'react'
export default function Toast({ message }){ if(!message) return null; return (<div className="fixed right-4 bottom-4 bg-black text-white p-3 rounded">{message}</div>) }