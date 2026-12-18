import type { Project } from "@/types";
import { CodeIcon, ExternalLinkIcon } from "@radix-ui/react-icons";
import {
  JSONIcon,
  JavaIcon,
  JavaScriptIcon,
  MySQLIcon,
  ReactIcon,
  SpringBootIcon,
} from "@/components/atoms/icons";

export const projects: Project[] = [
  {
    id: "devioz-recluta",
    name: "DeviozRecluta Express",
    description:
      "API REST en Java 21 y Spring Boot con arquitectura en capas (Controller, Service, Repository, Entity, DTO) para gestionar vacantes, postulantes y entrevistas, con persistencia en MySQL, Hibernate Validator y documentación en Swagger.",
    bannerUrl: "/poster/admin.svg",
    stackTech: [<JavaIcon />, <SpringBootIcon />, <MySQLIcon />, <JSONIcon />],
    ctas: [
      {
        link: "https://github.com/Ronalbh/devioz-recluta",
        text: "Repository",
        variant: "default",
        icon: <CodeIcon />,
      },
    ],
  } satisfies Project,
  {
    id: "tsp-juego",
    name: "Tours Lima (TSP Interactivo)",
    description:
      "Aplicación que resuelve el problema del agente viajero (TSP) mediante fuerza bruta con recursión (ciclos hamiltonianos) para hallar la ruta de menor costo entre 5 destinos del Perú, con grafo interactivo en SVG.",
    bannerUrl: "/poster/speed.svg",
    stackTech: [<JavaScriptIcon />, <JavaIcon />],
    ctas: [
      {
        link: "https://github.com/Ronalbh/tsp-juego",
        text: "Repository",
        variant: "secondary",
        icon: <CodeIcon />,
      },
      {
        link: "https://ronalbh.github.io/tsp-juego/",
        text: "Visitar",
        variant: "default",
        icon: <ExternalLinkIcon />,
      },
    ],
  } satisfies Project,
  {
    id: "java-core-ejercicios",
    name: "Java Core Developer — Ejercicios",
    description:
      "Colección de 47 ejercicios de fundamentos de Java y aplicaciones integradoras (cajero automático, login y mini agenda) del curso Java Core Developer en Tecylab, aplicando POO y colecciones.",
    bannerUrl: "/poster/web.svg",
    stackTech: [<JavaIcon />],
    ctas: [
      {
        link: "https://github.com/Ronalbh/java-core-developer-ejercicios",
        text: "Repository",
        variant: "default",
        icon: <CodeIcon />,
      },
    ],
  } satisfies Project,
  {
    id: "frontend-alltoke",
    name: "AlToke Frontend",
    description:
      "Aplicación web frontend desarrollada con React 18, React Router y Vite, estructurada en componentes modulares para ofrecer una navegación fluida y responsiva.",
    bannerUrl: "/poster/web.svg",
    stackTech: [<ReactIcon />, <JavaScriptIcon />],
    ctas: [
      {
        link: "https://github.com/Ronalbh/Frontend_alltoke",
        text: "Repository",
        variant: "default",
        icon: <CodeIcon />,
      },
    ],
  } satisfies Project,
];
