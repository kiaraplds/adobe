import { useEffect, useMemo, useState } from 'react'
import {
  Provider,
  defaultTheme,
  View,
  Flex,
  Heading,
  Text,
  Button,
  TableView,
  TableHeader,
  TableBody,
  Column,
  Row,
  Cell,
  DatePicker,
  SearchField,
  Divider,
} from '@adobe/react-spectrum'
import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'

type RowItem = {
  id: string
  initiative: string
  owner: string
  pod: string
  status: string
  updated: string
}

const THEME_PREFERENCE_KEY = 'dashboard-theme-preference'

type ThemeMode = 'light' | 'dark'

const getInitialThemeMode = (): ThemeMode => {
  try {
    const storedPreference = window.localStorage.getItem(THEME_PREFERENCE_KEY)
    return storedPreference === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const SAMPLE_ROWS: RowItem[] = [
  {
    id: '1',
    initiative: 'Spectrum design tokens',
    owner: 'A. Chen',
    pod: 'Foundations',
    status: 'In review',
    updated: 'Apr 8, 2026',
  },
  {
    id: '2',
    initiative: 'Express embed SDK',
    owner: 'M. Okonkwo',
    pod: 'Platform',
    status: 'On track',
    updated: 'Apr 10, 2026',
  },
  {
    id: '3',
    initiative: 'AEM Assets pipeline',
    owner: 'S. Rivera',
    pod: 'Enterprise',
    status: 'At risk',
    updated: 'Apr 4, 2026',
  },
  {
    id: '4',
    initiative: 'Localization QA dashboard',
    owner: 'J. Patel',
    pod: 'Growth',
    status: 'Planning',
    updated: 'Apr 11, 2026',
  },
]

function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode)
  const [search, setSearch] = useState('')
  const [syncPending, setSyncPending] = useState(false)
  const [reportDate, setReportDate] = useState<DateValue | null>(
    parseDate('2026-04-11'),
  )
  const isDarkMode = themeMode === 'dark'

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_PREFERENCE_KEY, themeMode)
    } catch {
      // Ignore localStorage errors and keep an in-memory preference.
    }
  }, [themeMode])

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) {
      return SAMPLE_ROWS
    }
    return SAMPLE_ROWS.filter((row) =>
      [row.initiative, row.owner, row.pod, row.status, row.updated].some((f) =>
        f.toLowerCase().includes(q),
      ),
    )
  }, [search])

  return (
    <Provider theme={defaultTheme} colorScheme={themeMode} height="100%">
      <View
        minHeight="100vh"
        backgroundColor="gray-100"
        UNSAFE_style={{ boxSizing: 'border-box' }}
      >
        <View
          borderBottomWidth="thin"
          borderBottomColor="gray-300"
          paddingX="size-600"
          paddingY="size-300"
          backgroundColor="gray-50"
        >
          <Flex justifyContent="space-between" alignItems="center" gap="size-200" wrap>
            <Flex direction="column" gap="size-65">
              <Text UNSAFE_className="dashboard-kicker">
                Adobe · Internal
              </Text>
              <Heading level={2}>Program health</Heading>
              <Text>Design system demo — React Spectrum default theme</Text>
            </Flex>
            <Flex gap="size-200" alignItems="center" wrap>
              <SearchField
                label="Search initiatives"
                placeholder="Filter by name, owner, pod…"
                width="size-4600"
                value={search}
                onChange={setSearch}
              />
              <button
                type="button"
                className={`theme-switch${isDarkMode ? ' is-dark' : ''}`}
                role="switch"
                aria-checked={isDarkMode}
                aria-label={isDarkMode ? 'Enable light mode' : 'Enable dark mode'}
                title={isDarkMode ? 'Enable light mode' : 'Enable dark mode'}
                onClick={() =>
                  setThemeMode((currentMode) =>
                    currentMode === 'dark' ? 'light' : 'dark',
                  )
                }
              >
                <span className="theme-switch-thumb" aria-hidden="true" />
              </button>
            </Flex>
          </Flex>
        </View>

        <View padding="size-600" maxWidth="1400px" marginX="auto">
          <Flex direction="column" gap="size-400">
            <Flex gap="size-300" alignItems="end" wrap>
              <DatePicker
                label="Reporting period"
                value={reportDate}
                onChange={setReportDate}
              />
              <Button
                variant="accent"
                onPress={() => {
                  setSyncPending(true)
                  window.setTimeout(() => setSyncPending(false), 1800)
                }}
                isPending={syncPending}
              >
                Sync to Workfront
              </Button>
            </Flex>

            <Divider size="M" />

            <View
              padding="size-300"
              borderRadius="medium"
              borderWidth="thin"
              borderColor="gray-300"
              backgroundColor="gray-50"
            >
              <Flex justifyContent="space-between" alignItems="baseline" marginBottom="size-200">
                <Heading level={3}>Active initiatives</Heading>
                <Text UNSAFE_className="dashboard-muted">
                  {filteredRows.length} shown
                </Text>
              </Flex>
              <TableView
                aria-label="Active initiatives"
                selectionMode="multiple"
                height="size-3000"
                overflowMode="wrap"
              >
                <TableHeader>
                  <Column minWidth={240}>Initiative</Column>
                  <Column width="20%">Owner</Column>
                  <Column width="18%">Pod</Column>
                  <Column width="14%">Status</Column>
                  <Column width="18%">Last update</Column>
                </TableHeader>
                <TableBody>
                  {filteredRows.map((item) => (
                    <Row key={item.id}>
                      <Cell>{item.initiative}</Cell>
                      <Cell>{item.owner}</Cell>
                      <Cell>{item.pod}</Cell>
                      <Cell>{item.status}</Cell>
                      <Cell>{item.updated}</Cell>
                    </Row>
                  ))}
                </TableBody>
              </TableView>
            </View>
          </Flex>
        </View>
      </View>
    </Provider>
  )
}

export default App
