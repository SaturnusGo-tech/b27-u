import {Gear, Person} from "@gravity-ui/icons";
import {Icon, Popup, Text} from "@gravity-ui/uikit";
import {useQuery} from "@tanstack/react-query";
import {useState} from "react";
import {z} from "zod";

import {requestJson} from "@/shared/api/http-client/http-client";
import type {ApplicationShellFooterProps} from "../types/types";

const profileSchema = z.object({
  userId: z.string(),
  login: z.string(),
  displayName: z.string(),
});

export function ApplicationShellFooter(props: ApplicationShellFooterProps) {
  const {compact, labels} = props;
  const [accountButton, setAccountButton] = useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const profile = useQuery({
    queryKey: ["workspace-profile"],
    queryFn: () => requestJson({path: "/api/auth/me", schema: profileSchema}),
    enabled: open,
  });

  return (
    <div className={compact ? "sova-shell__footer sova-shell__footer--compact" : "sova-shell__footer"}>
      <button type="button" className="sova-shell__footer-button"
        title={labels.applicationSettings} aria-label={labels.applicationSettings}
        aria-pressed={props.isApplicationSettingsOpen} onClick={props.onOpenApplicationSettings}>
        <Icon data={Gear} size={18} />
        {!compact && <Text variant="body-2">{labels.applicationSettings}</Text>}
      </button>
      <button ref={setAccountButton} type="button" className="sova-shell__footer-account-button"
        title={labels.account} aria-label={labels.account} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon data={Person} size={18} />
        {!compact && <Text variant="body-2">{labels.account}</Text>}
      </button>
      <Popup open={open} anchorElement={accountButton} onOpenChange={setOpen} placement="right-end"
        role="dialog" aria-label={labels.account}>
        <div className="sova-shell__account-popup-content">
          {profile.data ? <>
            <Text variant="subheader-2">{profile.data.displayName}</Text>
            <Text variant="body-2" color="secondary">{profile.data.login}</Text>
          </> : <Text variant="body-2">{profile.isError ? labels.accountAuthError : labels.accountLoading}</Text>}
        </div>
      </Popup>
    </div>
  );
}
