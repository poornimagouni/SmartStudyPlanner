import { AppSidebar } from '../AppSidebar';
import { ThemeProvider } from '../ThemeProvider';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <ThemeProvider>
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-[400px] w-full">
          <AppSidebar />
          <div className="flex-1 p-4 bg-muted/30">
            <p className="text-muted-foreground">Main content area</p>
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}