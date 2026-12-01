   import {FileText} from "@gravity-ui/icons";
   import {Icon, Text} from "@gravity-ui/uikit";
   
   import "@/modules/analysis-session/styles/analysis-scope-progress/analysis-scope-progress.css";
   
   import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
   import type {DocumentationSourceKind} from "@/modules/analysis-create/domain/documentation-source/documentation-source.types";
   import {sanitizeExternalHref} from "@/shared/security/url/safe-url";
   import {ANALYSIS_SCOPE_PROGRESS_COPY} from "../constants/constants";
   import type {AnalysisScopeProgressProps} from "../types/types";

   /**
    * Рендерит UI-блок `Analysis Scope Progress` в составе экрана хода анализа и live-прогресса.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function AnalysisScopeProgress(props: AnalysisScopeProgressProps) {
     const scopesWithDocuments = props.scopes.filter(
       (scope) => scope.documentationLinks.length > 0,
     );

     if (scopesWithDocuments.length === 0) {
       return null;
     }
   
     return (
       <section className="analysis-scope-progress">
         <div className="analysis-scope-progress__rail">
           {scopesWithDocuments.map((scope) => (
             <div
               key={scope.scopeId}
               className="analysis-scope-progress__item"
             >
                 <div
                   className="analysis-scope-progress__documentation-list"
                   aria-label={ANALYSIS_SCOPE_PROGRESS_COPY.documentsLabel}
                 >
                   {scope.documentationLinks.map((documentation, index) => {
                     const title = resolveDocumentationTitle(
                       documentation.documentationUrl,
                       index,
                     );
                     const sourceKind = resolveDocumentationSourceKind(
                       documentation.documentationUrl,
                     );
                     const brandAsset = resolveDocumentationSourceBrandAsset(sourceKind);
                     const safeHref = sanitizeExternalHref(documentation.documentationUrl);
   
                     return safeHref ? (
                       <a
                         key={documentation.documentationUrl}
                         href={safeHref}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="analysis-scope-progress__source-link analysis-scope-progress__source-link--document"
                         aria-label={`Открыть документацию ${title}`}
                       >
                         {brandAsset ? (
                           <img
                             src={brandAsset}
                             alt=""
                             className="analysis-scope-progress__source-brand"
                           />
                         ) : (
                           <Icon
                             data={FileText}
                             size={18}
                             className="analysis-scope-progress__documentation-icon"
                           />
                         )}
   
                         <span className="analysis-scope-progress__source-main">
                           <Text
                             as="span"
                             variant="body-1"
                             className="analysis-scope-progress__documentation-title"
                           >
                             {title}
                           </Text>
                         </span>
   
                         <span
                           aria-hidden="true"
                           className="analysis-scope-progress__source-chevron"
                         />
                       </a>
                     ) : null;
                   })}
                 </div>
             </div>
           ))}
         </div>
       </section>
     );
   }
   
   function resolveDocumentationTitle(
     documentationUrl: string,
     index: number,
   ): string {
     try {
       const url = new URL(documentationUrl);
       const hostname = url.hostname.replace(/^www\./, "");
       const pathname = decodeURIComponent(url.pathname)
         .replace(/\/+$/, "")
         .split("/")
         .filter(Boolean)
         .pop();
   
       if (hostname.includes("wiki")) {
         return pathname ? `Wiki · ${formatSlugTitle(pathname)}` : "Wiki";
       }

       if (hostname.includes("tms")) {
         return pathname ? `TMS · ${formatSlugTitle(pathname)}` : "TMS";
       }

       if (hostname.includes("tracker")) {
         return pathname ? `Tracker · ${pathname}` : "Tracker";
       }

       return pathname
         ? `${hostname} · ${formatSlugTitle(pathname)}`
         : hostname;
     } catch {
       return `${ANALYSIS_SCOPE_PROGRESS_COPY.documentationFallbackTitle} ${index + 1}`;
     }
   }

   function resolveDocumentationSourceKind(
     documentationUrl: string,
   ): DocumentationSourceKind {
     try {
       const host = new URL(documentationUrl).hostname.toLowerCase();
       if (host.includes("wiki")) return "wiki";
       if (host.includes("tms")) return "tms";
       if (host.includes("tracker")) return "tracker";
       return "generic";
     } catch {
       return "generic";
     }
   }

   function formatSlugTitle(value: string): string {
     return value
       .replace(/[-_]+/g, " ")
       .replace(/\s+/g, " ")
       .trim();
   }
