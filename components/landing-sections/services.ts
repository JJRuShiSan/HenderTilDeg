export interface Service {
    id: number
    title: string
    description: string
    fullDescription: string
}

// Placeholder service list. Replace these entries with real services
// (and consider moving this list into a CMS, API, or i18n source).
export const services: Service[] = [
    {
        id: 1,
        title: "Hjemmehjelp - 750 kr/time",
        description: "Description Description Description",
        fullDescription:
            "Vi hjelper deg med de daglige gjøremålene i hjemmet som kan være vanskelige å håndtere alene. Enten det dreier seg om lett husarbeid, hjelp til organisering, støtte i hverdagen eller praktiske oppgaver rundt i huset — er vi her for deg. Vårt mål er at du skal føle deg trygg og ivaretatt i ditt eget hjem, slik at du kan bo hjemme lengre og leve livet på dine egne premisser.",
    },
    {
        id: 2,
        title: "Rengjøring - 750 kr/time",
        description:
            "Description Description Description Description Description Description",
        fullDescription:
            "Et rent og ryddig hjem gir ro i hverdagen. Vi tilbyr grundig og pålitelig rengjøring tilpasset dine behov — fra støvsuging og mopping av gulv til rengjøring av bad, kjøkken og andre rom. Vi bruker tid på detaljene, slik at du slipper det. Du bestemmer hvor ofte og hva som skal gjøres, og vi sørger for at hjemmet ditt alltid føles friskt og innbydende.",
    },
    {
        id: 3,
        title: "Handling - 700 kr/time",
        description: "Description Description Description",
        fullDescription:
            "Har du vanskeligheter med å komme deg til butikken, eller ønsker du rett og slett å spare tid? Vi tar handleturene for deg. Du gir oss handlelisten din, så sørger vi for at varene blir kjøpt inn og levert hjem til deg — ferske, riktige og i god stand. Vi handler med omtanke og passer alltid på at du får det du trenger, innenfor budsjettet ditt.",
    },
    {
        id: 4,
        title: "Følger til avtale - 800 kr/time",
        description: "Description Description Description",
        fullDescription:
            "Vi følger deg trygt og stødig til lege, sykehus, tannlege eller andre viktige avtaler. Du slipper å bekymre deg for transport, ventetid eller å navigere deg frem alene. Vi er med deg gjennom hele besøket — fra du forlater hjemmet til du er trygt tilbake igjen. For oss handler dette om mer enn bare transport; det handler om at du skal føle deg sett, støttet og ikke alene.",
    },
    {
        id: 5,
        title: "Fast månedsavtale - 8500 kr",
        description: "Description Description Description",
        fullDescription:
            "Ønsker du fast og forutsigbar hjelp hver måned — uten å måtte bestille på nytt hver gang? Med vår faste månedsavtale får du en skreddersydd plan tilpasset akkurat dine behov, slik at hverdagen din alltid er ivaretatt. Vi avtaler hvilke tjenester du trenger, hvor ofte og når — og så tar vi oss av resten. Du betaler én fast pris i måneden, og vi sørger for at alt går som det skal. Trygghet, kontinuitet og personlig omsorg — måned etter måned.",
    },
] as const
