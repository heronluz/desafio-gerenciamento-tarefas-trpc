import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskForm } from "@/components/task-form";

const mockPush = jest.fn();
const mockRefresh = jest.fn();
const mockReset = jest.fn();
const mockCreateMutate = jest.fn();
const mockUpdateMutate = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    refresh: mockRefresh,
  }),
}));

jest.mock("@/lib/trpc/client", () => ({
  trpc: {
    useUtils: () => ({
      task: {
        listInfinite: {
          reset: mockReset,
        },
      },
    }),
    task: {
      create: {
        useMutation: () => ({
          mutate: mockCreateMutate,
          isPending: false,
        }),
      },
      update: {
        useMutation: () => ({
          mutate: mockUpdateMutate,
          isPending: false,
        }),
      },
    },
  },
}));

describe("TaskForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve mostrar "Título é obrigatório." ao enviar sem título', async () => {
    const user = userEvent.setup();

    render(<TaskForm mode="create" />);

    await user.click(screen.getByRole("button", { name: /criar tarefa/i }));

    expect(screen.getByText("Título é obrigatório.")).toBeInTheDocument();
    expect(mockCreateMutate).not.toHaveBeenCalled();
  });

  it("deve chamar a mutate ao enviar formulario valido em modo create", async () => {
    const user = userEvent.setup();

    render(<TaskForm mode="create" />);

    await user.type(screen.getByLabelText(/título/i), "Minha nova tarefa");

    await user.type(screen.getByLabelText(/descrição/i), "Descrição de teste");

    await user.click(screen.getByRole("button", { name: /criar tarefa/i }));

    expect(mockCreateMutate).toHaveBeenCalledWith({
      titulo: "Minha nova tarefa",
      descricao: "Descrição de teste",
    });
  });
});
