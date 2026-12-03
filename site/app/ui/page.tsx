import {
  ActionButton,
  AppCard,
  Button,
  Checkbox,
  Crumbs,
  Dialog,
  Field,
  IconButton,
  Input,
  Select,
  Textarea,
  ListRow,
  SectionLabel,
  SegmentedControl,
  StateMessage,
  StatusGlyph,
  Table,
  Tag,
  Toast,
  type ActionButtonVariant,
  type AppCardVariant,
  type SegmentedOption,
  type StateMessageKind,
  type StatusGlyphStatus,
} from '@otto-nation/brand';

export const metadata = {
  robots: { index: false, follow: false },
};

const STATUSES: { status: StatusGlyphStatus; label: string }[] = [
  { status: 'pass', label: 'Passed' },
  { status: 'fail', label: 'Failed' },
  { status: 'running', label: 'Running' },
  { status: 'warn', label: 'Warning' },
  { status: 'none', label: 'None' },
];

const ACTION_VARIANTS: ActionButtonVariant[] = ['solid', 'outline'];
const ACTION_STATES = [
  { state: 'rest', dense: false, disabled: false },
  { state: 'dense', dense: true, disabled: false },
  { state: 'disabled', dense: false, disabled: true },
] as const;

const SEGMENTED_OPTIONS: SegmentedOption[] = [
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
  { value: 'all', label: 'All' },
];

const LIST_ROWS = [
  { state: 'rest', selected: false, dense: false },
  { state: 'dense', selected: false, dense: true },
  { state: 'selected', selected: true, dense: false },
] as const;

const CARD_VARIANTS: AppCardVariant[] = ['card', 'popover'];
const INPUT_STATES = [
  { state: 'rest', dense: false, disabled: false },
  { state: 'dense', dense: true, disabled: false },
  { state: 'disabled', dense: false, disabled: true },
] as const;

const STATE_MESSAGES: {
  kind: StateMessageKind;
  children?: string;
  action?: boolean;
}[] = [
  { kind: 'empty', children: 'No pull requests' },
  { kind: 'loading' },
  { kind: 'stale', children: 'stale 2m ago' },
  { kind: 'error', children: 'Could not load pull requests', action: true },
];

export default function UiPage() {
  return (
    <main>
      <h1 data-specimen="page">App UI specimens</h1>
      <section data-specimen="status-glyph">
        <ul>
          {STATUSES.map(({ status, label }) => (
            <li key={status} data-specimen={`status-${status}`}>
              <StatusGlyph status={status} label={label} />
            </li>
          ))}
          <li key="pass-sr" data-specimen="status-pass-sr">
            <StatusGlyph status="pass" label="Passed (visually hidden)" showLabel={false} />
          </li>
        </ul>
      </section>
      <section data-specimen="tag">
        <Tag>queued</Tag>
      </section>
      <section data-specimen="section-label">
        <SectionLabel>Open</SectionLabel>
      </section>
      <section data-specimen="section-label-count">
        <SectionLabel count={3}>Open</SectionLabel>
      </section>
      <section data-specimen="crumbs">
        <Crumbs
          items={[
            { label: 'Workbench', href: '/' },
            { label: 'PRs', href: '/ui' },
            { label: '#42' },
          ]}
        />
      </section>
      <section data-specimen="crumbs-here-only">
        <Crumbs
          items={[
            { label: 'Workbench', href: '/' },
            { label: 'Draft' },
            { label: '#42' },
          ]}
        />
      </section>
      {ACTION_VARIANTS.map((variant) =>
        ACTION_STATES.map(({ state, dense, disabled }) => (
          <section
            key={`${variant}-${state}`}
            data-specimen={`action-${variant}-${state}`}
          >
            <ActionButton variant={variant} dense={dense} disabled={disabled}>
              Action
            </ActionButton>
          </section>
        )),
      )}
      <section data-specimen="button-page-solid">
        <Button>Page solid</Button>
      </section>
      <section data-specimen="button-page-outline">
        <Button variant="outline">Page outline</Button>
      </section>
      <section data-specimen="button-page-link">
        <Button href="/ui">Page link</Button>
      </section>
      <section data-specimen="button-page-ondark">
        <Button onDark>Page onDark</Button>
      </section>
      <section
        data-specimen="segmented-ondark"
        className="bg-[var(--ow-block)] p-[var(--ow-space-4)]"
      >
        <SegmentedControl
          options={SEGMENTED_OPTIONS}
          value="open"
          label="Status"
          onDark
        />
      </section>
      <section data-specimen="button-page-danger">
        <Button variant="danger">Delete</Button>
      </section>
      {ACTION_VARIANTS.map((variant) =>
        ACTION_STATES.map(({ state, dense, disabled }) => (
          <section
            key={`app-${variant}-${state}`}
            data-specimen={`button-app-${variant}-${state}`}
          >
            <Button size="app" variant={variant} dense={dense} disabled={disabled}>
              App
            </Button>
          </section>
        )),
      )}
      <section data-specimen="button-app-danger-rest">
        <Button size="app" variant="danger">
          Delete
        </Button>
      </section>
      <section data-specimen="button-app-danger-disabled">
        <Button size="app" variant="danger" disabled>
          Delete
        </Button>
      </section>
      <section data-specimen="segmented">
        <SegmentedControl
          options={SEGMENTED_OPTIONS}
          value="open"
          label="Status"
        />
      </section>
      <section data-specimen="segmented-dense">
        <SegmentedControl
          options={SEGMENTED_OPTIONS}
          value="open"
          label="Status"
          dense
        />
      </section>
      {LIST_ROWS.map(({ state, selected, dense }) => (
        <section key={state} data-specimen={`list-row-${state}`}>
          <ListRow selected={selected} dense={dense}>
            otto-nation/brand
          </ListRow>
        </section>
      ))}
      {CARD_VARIANTS.map((variant) => (
        <section key={variant} data-specimen={`app-card-${variant}`}>
          <AppCard variant={variant}>{`${variant} body`}</AppCard>
        </section>
      ))}
      <section data-specimen="app-card-title">
        <AppCard title="Pane">Card body</AppCard>
      </section>
      {INPUT_STATES.map(({ state, dense, disabled }) => (
        <section key={state} data-specimen={`input-${state}`}>
          <Input dense={dense} disabled={disabled} defaultValue="branch" />
        </section>
      ))}
      <section data-specimen="input-invalid">
        <Input aria-invalid="true" defaultValue="branch" />
      </section>
      <section data-specimen="field-hint">
        <Field id="spec-title" label="Title" hint="A short name">
          {(p) => <Input {...p} />}
        </Field>
      </section>
      <section data-specimen="field-error">
        <Field id="spec-notes" label="Title" hint="A short name" error="Required">
          {(p) => <Textarea {...p} />}
        </Field>
      </section>
      <section data-specimen="textarea-rest">
        <Textarea defaultValue="notes" />
      </section>
      <section data-specimen="textarea-disabled">
        <Textarea disabled defaultValue="notes" />
      </section>
      <section data-specimen="textarea-invalid">
        <Textarea aria-invalid="true" defaultValue="notes" />
      </section>
      <section data-specimen="select-rest">
        <Select defaultValue="open">
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="all">All</option>
        </Select>
      </section>
      <section data-specimen="select-dense">
        <Select dense defaultValue="open">
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="all">All</option>
        </Select>
      </section>
      <section data-specimen="select-disabled">
        <Select disabled defaultValue="open">
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="all">All</option>
        </Select>
      </section>
      <section data-specimen="icon-button-rest">
        <IconButton label="Close">×</IconButton>
      </section>
      <section data-specimen="icon-button-dense">
        <IconButton label="Close" dense>
          ×
        </IconButton>
      </section>
      <section data-specimen="icon-button-pressed">
        <IconButton label="Close" pressed>
          ×
        </IconButton>
      </section>
      <section data-specimen="icon-button-danger">
        <IconButton label="Close" tone="danger">
          ×
        </IconButton>
      </section>
      <section data-specimen="icon-button-disabled">
        <IconButton label="Close" disabled>
          ×
        </IconButton>
      </section>
      <section data-specimen="checkbox-rest">
        <Checkbox label="Bench" />
      </section>
      <section data-specimen="checkbox-checked">
        <Checkbox label="Bench" defaultChecked />
      </section>
      <section data-specimen="checkbox-disabled">
        <Checkbox label="Bench" disabled />
      </section>
      <section data-specimen="checkbox-bare">
        <Checkbox aria-label="Bench" />
      </section>
      <section data-specimen="dialog-specimen">
        <Dialog
          id="dialog-specimen"
          open
          title="Delete routine"
          actions={
            <>
              <Button variant="outline">Cancel</Button>
              <Button variant="danger">Delete</Button>
            </>
          }
        >
          This cannot be undone.
        </Dialog>
      </section>
      <section data-specimen="toast-info">
        <Toast>Saved</Toast>
      </section>
      <section data-specimen="toast-fail">
        <Toast status="fail">Could not save</Toast>
      </section>
      <section data-specimen="table">
        <Table caption="Buy list">
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell>Item</Table.HeaderCell>
              <Table.HeaderCell align="end" numeric>
                Amount
              </Table.HeaderCell>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            <Table.Row>
              <Table.Cell align="center">
                <Checkbox label="Flour" />
              </Table.Cell>
              <Table.Cell numeric>2</Table.Cell>
            </Table.Row>
            <Table.Row variant="section">
              <Table.Cell>Produce</Table.Cell>
              <Table.Cell />
            </Table.Row>
            <Table.Row>
              <Table.Cell muted>Note: organic</Table.Cell>
              <Table.Cell numeric>0</Table.Cell>
            </Table.Row>
            <Table.Row variant="total">
              <Table.Cell>Total</Table.Cell>
              <Table.Cell numeric>2</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table>
      </section>
      {STATE_MESSAGES.map(({ kind, children, action }) => (
        <section key={kind} data-specimen={`state-${kind}`}>
          <StateMessage
            kind={kind}
            action={
              action ? (
                <ActionButton variant="outline">Retry</ActionButton>
              ) : undefined
            }
          >
            {children}
          </StateMessage>
        </section>
      ))}
    </main>
  );
}
