import { useState } from "react"

export const useToggle = (initialValue)=>{
    const [state , setState] = useState(initialValue);
    const toggeler = (input="")=> {
        if (!input) {setState((prev)=>!prev)}
        else setState(input)
    }
    return [state , toggeler]
}