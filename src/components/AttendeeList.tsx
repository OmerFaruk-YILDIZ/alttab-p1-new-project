// Katılımcı tablosu: her satırda check-in butonu veya check-in saati bulunur.
import { cancelRegistrationAction, checkInAction } from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  if (registrations.length === 0) {
    return <p className="muted">Henüz kayıtlı katılımcı yok.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Ad soyad</th>
            <th>E-posta</th>
            <th>Check-in</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((registration) => (
            <tr key={registration.id}>
              <td>
                <span className="attendee">
                  <span className="avatar" aria-hidden="true">
                    {registration.fullName
                      .trim()
                      .charAt(0)
                      .toLocaleUpperCase("tr-TR")}
                  </span>
                  {registration.fullName}
                </span>
              </td>
              <td>{registration.email}</td>
              <td>
                <CheckInCell registration={registration} />
              </td>
              <td>
                <CancelCell registration={registration} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CancelCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt) return null;

  return (
    <form action={cancelRegistrationAction.bind(null, eventId, id)}>
      <button className="button button-cancel">İptal et</button>
    </form>
  );
}

function CheckInCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt) {
    return <span className="badge-done">✓ {formatTime(checkedInAt)}</span>;
  }

  return (
    <form action={checkInAction.bind(null, eventId, id)}>
      <button className="button">Check-in yap</button>
    </form>
  );
}
