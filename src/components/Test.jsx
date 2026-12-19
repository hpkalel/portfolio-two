import { useEffect, useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/fr";

export default function Test() {
  const [now, setNow] = useState(() => dayjs().locale("fr"));

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(dayjs().locale("fr"));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <p>Locale active : {now.locale()}</p>
      <time>{now.format("dddd D MMMM YYYY - HH:mm:ss")}</time>
    </div>
  );
}