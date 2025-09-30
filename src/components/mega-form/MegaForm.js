import React from 'react';
import FormSection from './FormSection';
import NumberField from './fields/NumberField';
import TextField from './fields/TextField';
import ToggleField from './fields/ToggleField';
import { calculateQuotaPreview } from './quota';
import { initialState } from './state';

const MegaForm = () => {
  const [formState, setFormState] = React.useState(initialState);

  const quotaPreview = calculateQuotaPreview(formState);

  return (
    <div className="example mega-form">
      <h2>Monolithic team settings form</h2>
      <form className="grid">
        <FormSection title="Identity">
          {/* Issue: each inline arrow recreates handlers -> every field re-renders */}
          <TextField label="Full name" value={formState.name} onChange={value => setFormState({ ...formState, name: value })} />
          <TextField label="Work email" value={formState.email} onChange={value => setFormState({ ...formState, email: value })} />
          <TextField label="Job title" value={formState.title} onChange={value => setFormState({ ...formState, title: value })} />
        </FormSection>

        <FormSection title="Preferences">
          <ToggleField label="Enable notifications" value={formState.notifications} onChange={value => setFormState({ ...formState, notifications: value })} />
          <ToggleField label="Weekly summary" value={formState.weeklySummary} onChange={value => setFormState({ ...formState, weeklySummary: value })} />
          <NumberField label="Quota" value={formState.quota} onChange={value => setFormState({ ...formState, quota: value })} />
        </FormSection>

        <FormSection title="Scheduling">
          <TextField label="Department" value={formState.department} onChange={value => setFormState({ ...formState, department: value })} />
          <TextField label="Timezone" value={formState.timezone} onChange={value => setFormState({ ...formState, timezone: value })} />
          <div className="field">
            <strong>Quota preview</strong>
            <p>{quotaPreview.toLocaleString()} tasks/quarter</p>
          </div>
        </FormSection>
      </form>
      <section className="card">
        <h3>Raw payload</h3>
        <pre>{JSON.stringify(formState, null, 2)}</pre>
      </section>
    </div>
  );
};

export default MegaForm;
