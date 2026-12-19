import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore();
        const { isOpen, zIndex } = windows[windowKey];
        const ref = useRef(null);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            el.style.display = "block";
            gsap.fromTo(
                el,
                {
                    scale: 0.8,
                    opacity: 0,
                    y: 40
                },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    duration: 0.2,
                    ease: "power3.out"
                }
            )
        }, [isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            // pour mettre le draggable uniquement sur le div#owndrag que j'ai créé
            // const owndrag = el.querySelector("#owndrag");

            const [instance] = Draggable.create(el, {
                // trigger: header pour mettre le draggable uniquement sur le div#owndrag que j'ai créé
                // trigger: owndrag,
                dragClickables: false,
                clickableTest: (element) =>
                    element.closest(".close, .minimize, .maximize, [data-no-drag]") !== null,
                // j'avais desactivé le focus ici pour que ca soit pas declenché uniquemnt par la draggable
                onPress: () => focusWindow(windowKey),
            });

            return () => instance.kill();
        }, []);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;

            el.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        return <section
            id={windowKey}
            ref={ref}
            style={{ zIndex }}
            className="absolute"
        // j'avais activé ceci pour permettre d'avoir le focus quand on clique n'importe sur la fenetre
        // onPointerDown={() => focusWindow(windowKey)}
        >
            <Component {...props} />
        </section>
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name ||
        "Component"})`;

    return Wrapped;
}
export default WindowWrapper