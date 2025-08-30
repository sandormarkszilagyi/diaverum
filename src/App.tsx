import type { LabResult } from "./domain";
import { useAppController } from "./appController";
import { LoadingIndicator } from "./components/loadingIndicator";
import { PropertiesCard } from "./components/propertiesCard";

export interface AppVM {
  labResult?: LabResult;
  isLoading: boolean;
  error?: string;
}

export function App() {
  const { isLoading, labResult, error } = useAppController();

  return (
    <section className="flex flex-col gap-4 p-4">
      <header>
        <h1 className="text-2xl font-bold">Diaverum</h1>
      </header>

      <main className="flex flex-col gap-8">
        {isLoading && <LoadingIndicator />}

        {error && <p className="text-red-500">{error}</p>}

        {!error && labResult
          ? labResult.map((item, i) => <PropertiesCard key={i} list={item} />)
          : null}

        {labResult?.length === 0 && <p>The lab result is empty.</p>}
      </main>
    </section>
  );
}
