import AskForm from "./components/AskForm";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/Sidebar"

export type FileType = {
	value: string
	label: string
	file: File
	type: "csv" | "md"
}

const fileDefinitions = [
	{ value: "races_de_chats", label: "Races de chats", path: "datas/races_de_chats.csv", type: "csv" as const },
	{ value: "documentation", label: "Documentation de l'application", path: "documentations/app.md", type: "md" as const },
];

export async function loadPreImportedFiles(): Promise<FileType[]> {
	const files: FileType[] = [];
	
	for (const def of fileDefinitions) {
		try {
			const response = await fetch(`/${def.path}`);
			const blob = await response.blob();
			
			const fileName = def.path.split('/').pop() || def.path;
			const file = new File([blob], fileName, { type: blob.type });
			
			files.push({
				value: def.value,
				label: def.label,
				file,
				type: def.type
			});
		} catch (error) {
			console.error(`Erreur lors du chargement de ${def.path}:`, error);
		}
	}
	
	return files;
}

function Layout() {
  const { state } = useSidebar();
  const sidebarWidth = state === "collapsed" ? "0rem" : "15.5rem";

  return (
    <div className="flex min-h-screen w-full">
      {/* Sidebar avec largeur dynamique */}
      <div className="flex z-50" style={{ width: sidebarWidth }}>
        <AppSidebar />
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col">
          <main>
            <AskForm />
          </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <SidebarProvider defaultOpen={localStorage.getItem("sidebar-state") === "open"}>
      <Layout />
    </SidebarProvider>
  );
}