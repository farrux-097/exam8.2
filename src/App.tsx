import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./pages";
import { Provider } from "react-redux";
import { store } from "./redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const App = () => {
  return (
    <div className="dark:bg-slate-950 dark:text-white">
      <BrowserRouter>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <AppRoutes />
          </QueryClientProvider>
        </Provider>
      </BrowserRouter>
    </div>
  );
};

export default App;
