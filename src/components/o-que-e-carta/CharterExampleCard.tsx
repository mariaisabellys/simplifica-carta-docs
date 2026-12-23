import { aboutCharterPageContent } from "../../content/pages/o-que-e-carta";
import { organizeInformationPageContent, type PreparationInformation, type PreparationInformationId } from "../../content/pages/organizar-informacoes";
import { ForwardArrow } from "../ui/NavArrow";

const information: readonly PreparationInformation[] = organizeInformationPageContent.information;

/* The example of a field, as in "Organizar informações": one text, or one line per part (steps: only their titles),
   without the ";" or "." at the end of list items. */
function exampleLines(id: PreparationInformationId): readonly string[] {
  const example = information.find((item) => item.id === id)?.example ?? [];
  if (typeof example === "string") return [example];
  return example.map((part) => (part.tag && part.label ? part.label.replace(/^\d+\.\s*/, "") : part.value.replace(/[;.]$/, "")));
}

/* "Veja na prática": a short finished Carta (CIN). The texts come from the examples of "Organizar informações",
   so both pages always match. The section is self-contained: to take it off the page, remove <CharterExampleCard />. */
export function CharterExampleCard() {
  const { title, description, label, fields, action } = aboutCharterPageContent.example;
  return (
    <section className="charter-example" aria-labelledby="example-title">
      <div className="page-container">
        <div className="charter-section__heading">
          <h2 id="example-title">{title}</h2>
          <p>{description}</p>
        </div>
        <article className="charter-sheet">
          <header className="charter-sheet__header">
            <p className="charter-sheet__label">{label}</p>
            <h3>{exampleLines("service-name")[0]}</h3>
            <p>{exampleLines("service-description")[0]}</p>
          </header>
          <div className="charter-sheet__fields">
            {fields.map((field) => {
              const lines = exampleLines(field.id);
              const List = field.id === "steps" ? "ol" : "ul";
              return (
                <section key={field.id}>
                  <h4>{field.title}</h4>
                  {lines.length === 1 ? <p>{lines[0]}</p> : <List>{lines.map((line) => <li key={line}>{line}</li>)}</List>}
                </section>
              );
            })}
          </div>
        </article>
        <a className="charter-example__link" href={action.href}>{action.label}<ForwardArrow /></a>
      </div>
    </section>
  );
}
