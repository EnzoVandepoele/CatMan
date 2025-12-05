import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

export function ResourceDialog({ trigger, title, children }: { trigger: React.ReactNode, title: string, children: React.ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent className="bg-[#f5f5f5] dark:bg-[#27272a] max-w-6xl max-h-3xl">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                <div className="overflow-auto max-h-[60vh]" style={{ scrollbarColor: "#80808057 transparent" }}>
                    {children}
                </div>
            </DialogContent>
        </Dialog>
    );
}
