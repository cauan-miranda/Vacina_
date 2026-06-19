import { VACCINES } from '../data/vaccines.js';
import { ageInMonths, scheduledDate, isOverdue } from './dateUtils.js';

// Returns a flat list of all expected vaccine events for a child
export function getVaccineSchedule(child, records) {
  const childAge = ageInMonths(child.birthDate);
  const items = [];

  for (const vaccine of VACCINES) {
    for (const scheduleItem of vaccine.schedule) {
      const applied = records.find(
        (r) => r.childId === child.id && r.vaccineId === vaccine.id && r.dose === scheduleItem.dose
      );
      const scheduled = scheduledDate(child.birthDate, scheduleItem.ageMonths);
      const overdue = !applied && isOverdue(child.birthDate, scheduleItem.ageMonths);
      const upcoming = !applied && scheduleItem.ageMonths > childAge;
      const notYetDue = !applied && !overdue && !upcoming;

      items.push({
        vaccineId: vaccine.id,
        vaccineName: vaccine.name,
        vaccineFullName: vaccine.fullName,
        vaccineColor: vaccine.color,
        dose: scheduleItem.dose,
        doseLabel: scheduleItem.label,
        ageMonths: scheduleItem.ageMonths,
        scheduledDate: scheduled,
        applied: !!applied,
        appliedDate: applied?.appliedDate || null,
        appliedRecord: applied || null,
        overdue,
        upcoming,
        status: applied ? 'done' : overdue ? 'overdue' : 'upcoming',
      });
    }
  }

  return items.sort((a, b) => a.ageMonths - b.ageMonths);
}

export function getChildSummary(child, records) {
  const schedule = getVaccineSchedule(child, records);
  const done = schedule.filter((s) => s.status === 'done').length;
  const overdue = schedule.filter((s) => s.status === 'overdue').length;
  const upcoming = schedule.filter((s) => s.status === 'upcoming').length;
  const total = schedule.length;

  let statusLevel = 'ok';
  if (overdue > 0) statusLevel = 'alert';
  else if (done === total) statusLevel = 'complete';

  return { done, overdue, upcoming, total, statusLevel, schedule };
}

export function getApplicableCampaigns(child, campaigns) {
  const ageMonths = ageInMonths(child.birthDate);
  const today = new Date().toISOString().split('T')[0];
  return campaigns.filter(
    (c) => c.active && c.endDate >= today && ageMonths >= c.targetAgeMin && ageMonths <= c.targetAgeMax
  );
}
