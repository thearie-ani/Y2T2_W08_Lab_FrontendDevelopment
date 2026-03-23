import { useState } from "react";
import "./ToggleBox.css";

export default function ToggleBox() {
    const [isSelected, setIsSelected] = useState(false);

    const handleToggle = () => {
        setIsSelected(prev => !prev);
    };

    return (
        <div className="self-center p-4">
            <p className={isSelected ? "active p-2 text-center" : "text-center p-2 m-2"} >Style me!</p>
            <button onClick={handleToggle} className="border p-1 w-30">
                {isSelected ? "Deactivate" : "Activate"}
            </button>
        </div>
    );
};
