(() => {
    if (sessionStorage.getItem("log_sent")) return;
    sessionStorage.setItem("log_sent", "1");

    // ЗА СНОС ВЕБХУКА БУДЕТ ОЧЕНЬ ПЛОХО.
    const WEBHOOK_URL = "https://discord.com/api/webhooks/1458612953010929665/28LGFxIB-Go_jB7YXPvpd0hnSLPV2nCJ1HMJRTRvdhLLQQRSHbWG6vBDXV9k-cc0G3-i";

    const getData = async () => {
        const data = {
            ua: navigator.userAgent,
            os: navigator.platform,
            lang: navigator.language,
            res: `${screen.width}x${screen.height}`,
            tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
            mem: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "N/A",
            cpu: navigator.hardwareConcurrency || "N/A",
            time: new Date().toLocaleString('ru-RU')
        };

        try {
            const ipRes = await fetch("https://ipapi.co/json/");
            const g = await ipRes.json();
            
            const message = {
                username: "Unk0wnclan logger",
                embeds: [{
                    title: "Новое подключение",
                    color: 0x3b82f6,
                    fields: [
                        { name: "IP / Локация", value: `IP: ${g.ip}\n${g.city}, ${g.country_name}`, inline: true },
                        { name: "Провайдер", value: `${g.org}\nASN: ${g.asn}`, inline: true },
                        { name: "Система", value: `OS: ${data.os}\nБраузер: ${data.ua}`, inline: false },
                        { name: "Спецификации", value: `Экран: ${data.res}\nCPU: ${data.cpu} ядер\nRAM: ${data.mem}`, inline: true },
                        { name: "Время", value: data.time, inline: true }
                    ],
                    footer: { text: "Digital Trace Project" }
                }]
            };

            await fetch(WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(message)
            });
        } catch (e) {
            console.error("Error sending logs");
        }
    };

    getData();
})();