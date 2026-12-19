import { useEffect, useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/fr";
import { navIcons, navLinks } from "#constants"
import useWindowStore from "#store/window";

const Navbar = () => {

    const [now, setNow] = useState(() => dayjs().locale("fr"));

    useEffect(() => {
        let intervalId;

        const current = dayjs();
        const msUntilNextMinute =
            (60 - current.second()) * 1000 - current.millisecond();

        const timeoutId = setTimeout(() => {
            setNow(dayjs().locale("fr"));

            // Ensuite, mise à jour toutes les 60 secondes (1 minute)
            intervalId = setInterval(() => {
                setNow(dayjs().locale("fr"));
            }, 60000);
        }, msUntilNextMinute);

        return () => {
            clearTimeout(timeoutId);
            clearInterval(intervalId);
        };
    }, []);

    const { openWindow } = useWindowStore();

    return (
        <nav>
            <div>
                <img src="/images/logo.svg" alt="logo" />
                <p className="font-bold">hpaulin</p>

                <ul>
                    {navLinks.map(({ id, name, type }) => (
                        <li key={id} onClick={() => openWindow(type)}>
                            <p>{name}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <ul>
                    {navIcons.map(({ id, img }) => (
                        <li key={id}>
                            <img src={img} className="icon-hover" alt={`icon-${id}`} />
                        </li>
                    ))}
                </ul>

                <time>{now.format('ddd D MMM YYYY HH : mm')}</time>
            </div>
        </nav>
    )
}

export default Navbar