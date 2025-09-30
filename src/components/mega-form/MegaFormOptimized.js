import React from 'react';
import FormSection from './FormSection';
import NumberFieldOptimized from './fields/NumberField.optimized';
import TextFieldOptimized from './fields/TextField.optimized';
import ToggleFieldOptimized from './fields/ToggleField.optimized';
import { calculateQuotaPreview } from './quota';
import { initialState, reducer } from './state';

const MegaFormOptimized = () => {
  const [state, dispatch] = React.useReducer(reducer, initialState);

  const quotaPreview = React.useMemo(() => calculateQuotaPreview(state.quota), [state.quota]);

  return (
    <div className="example mega-form">
      <h2>Team settings form (optimized)</h2>
      <form className="grid">
        <FormSection title="Identity">
          <TextFieldOptimized label="Full name" field="name" value={state.name} dispatch={dispatch} />
          <TextFieldOptimized label="Work email" field="email" value={state.email} dispatch={dispatch} />
          <TextFieldOptimized label="Job title" field="title" value={state.title} dispatch={dispatch} />
        </FormSection>

        <FormSection title="Preferences">
          <ToggleFieldOptimized label="Enable notifications" field="notifications" value={state.notifications} dispatch={dispatch} />
          <ToggleFieldOptimized label="Weekly summary" field="weeklySummary" value={state.weeklySummary} dispatch={dispatch} />
          <NumberFieldOptimized label="Quota" field="quota" value={state.quota} dispatch={dispatch} />
        </FormSection>

        <FormSection title="Scheduling">
          <TextFieldOptimized label="Department" field="department" value={state.department} dispatch={dispatch} />
          <TextFieldOptimized label="Timezone" field="timezone" value={state.timezone} dispatch={dispatch} />
          <div className="field">
            <strong>Quota preview</strong>
            <p>{quotaPreview.toLocaleString()} tasks/quarter</p>
          </div>
        </FormSection>
      </form>
      <section className="card">
        <h3>Raw payload</h3>
        <pre>{JSON.stringify(state, null, 2)}</pre>
      </section>
    </div>
  );
};

export default MegaFormOptimized;
