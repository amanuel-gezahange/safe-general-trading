import { businessFields } from "@/lib/data";
import FieldIcon from "@/components/FieldIcon";
import "./SupplyChain.css";
import "./ProductLineup.css";

/**
 * Brand graphic: the business fields as icon tiles.
 * Each tile jumps to (and opens) that field further down the page.
 */
export default function SectorGrid() {
  return (
    <div className="sgt-chain sgt-lineup">
      <ul className="sgt-lineup-grid" aria-label="Industries we serve">
        {businessFields.map((field, index) => {
          const count = field.products.length;

          return (
            <li key={field.slug}>
              {/* plain anchor: same-page jump, fires "hashchange" for OpenOnHash */}
              <a
                href={`#${field.slug}`}
                className="sgt-lineup-tile"
                aria-label={`${field.title} — ${count} products`}
              >
                <span className="sgt-lineup-top" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{count} products</span>
                </span>
                <span className="sgt-lineup-icon" aria-hidden="true">
                  <FieldIcon slug={field.slug} />
                </span>
                <span className="sgt-lineup-name" aria-hidden="true">
                  {field.shortTitle}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
