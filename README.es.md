# Computer Science Practice — portada

Portada de **Computer Science Practice**, un proyecto con material de refuerzo para el Grado
en Ingeniería Informática. El contenido sigue los planes de estudio de las universidades
españolas.

Web: https://computer-science-practice.github.io

## Qué hace

- Presenta el proyecto y cómo se organiza cada asignatura.
- Enlaza a [Itinerarios](https://github.com/computer-science-practice/itinerarios), con los planes de estudio por
  universidad.
- Lista las asignaturas publicadas, con enlace a cada una.
- Muestra el equipo del proyecto en una ventana emergente (`/#equipo`), a la que enlazan
  también las asignaturas.
- Tiene un buscador de conceptos que busca en las fichas de todas las asignaturas, con su página de
  resultados (`/buscar/?q=…`).

## Cómo encuentra las asignaturas

Cada asignatura vive en su propio repositorio de la organización. Al compilar, la portada:

1. Lista los repositorios públicos de la organización con la etiqueta (*topic*) `asignatura`.
2. Lee la ficha que publica cada uno (`/<asignatura>/subject.json`) con su nombre y
   descripción en los dos idiomas.
3. Muestra solo las asignaturas cuya ficha ya está publicada.

Después las agrupa por materia, en el orden de `src/data/materias.json`. Al publicar una asignatura se
añade a ese archivo; mientras no esté, sale en un grupo final, "Otras asignaturas".

Para el buscador, lee también los conceptos que publica cada asignatura
(`/<asignatura>/conceptos.json`) y los junta en `/conceptos.json`. Una asignatura que todavía no
los publica no sale en el buscador.

## Estructura

```
src/i18n/            ← textos de la portada en español e inglés
src/data/equipo.json ← miembros del equipo
src/data/materias.json ← materias y orden de las asignaturas
src/components/      ← plantilla de la portada y ventana del equipo
src/lib/             ← carga de las asignaturas y utilidades de idioma
src/pages/           ← páginas en español (raíz) e inglés (/en/)
```

Los datos comunes del proyecto (dirección de la web, nombre, organización) y el despliegue
vienen del repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Trabajar en local

Requiere Node.js 22.23 o posterior.

```sh
npm install
npm run dev       # servidor local con recarga automática
npm run build     # compila la web en dist/
```

## Despliegue

Se compila y publica en GitHub Pages en cada push a `main` y una vez al día, para recoger las
asignaturas publicadas desde el último despliegue.

## Licencia

- **Textos** de la portada y del aviso legal (`src/i18n/`): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)).
- **Código** (el resto): [licencia MIT](LICENSE).
