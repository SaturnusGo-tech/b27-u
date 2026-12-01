   import {FileText} from "@gravity-ui/icons";
   import {Icon} from "@gravity-ui/uikit";
   
   import {resolveDocumentationSourceBrandAsset} from "@/modules/analysis-create/service/documentation-source-brand/documentation-source-brand.service";
   
   import type {DocumentationSourceBrandMarkProps} from "../types/types";
   
   /**
    * Рендерит UI-блок `Documentation Source Brand Mark` в составе сценария запуска анализа.
    * Компонент остаётся presentation-слоем: получает данные через props и не принимает инфраструктурных решений.
    */
   export function DocumentationSourceBrandMark(
     props: DocumentationSourceBrandMarkProps,
   ) {
     const asset = resolveDocumentationSourceBrandAsset(props.sourceKind);
   
     if (asset) {
       return (
         <img
           alt=""
           aria-hidden="true"
           src={asset}
           className="analysis-create-form__documentation-source-brand-image"
         />
       );
     }
   
     return (
       <Icon
         data={FileText}
         size={24}
         className="analysis-create-form__documentation-source-brand-fallback"
       />
     );
   }
