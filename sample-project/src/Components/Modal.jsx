import { useEffect } from "react"

export default function Modal({closeModal}) {


    useEffect(() => {
        const handleEscape = (e) => {
            if(e.key === "Escape"){
                closeModal();
            }
        }

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        }
    }, [closeModal]);

    return(
        <div className="modal-overlay" onClick={closeModal} >
        <div className="modal" onClick={(e) => e.stopPropagation()}>
            <p>This is my Modal</p>
            <button onClick={closeModal}>Close Modal</button>
        </div>
        </div>
    )
}