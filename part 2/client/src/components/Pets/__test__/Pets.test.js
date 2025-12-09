import { fireEvent, render, screen } from "@testing-library/react";
import { setupServer } from "msw/node";
import Pets from "../Pets";
import { rest } from "msw";
import mockedCats from "../../../mocks/cats.json";

const server = setupServer(
  rest.get("http://localhost:4000/cats", (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(mockedCats));
  })
);

describe("Test Pets component", () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  test("Test Initial Component render", async () => {
    render(<Pets />);
    const catCards = await screen.findAllByRole("article");
    expect(catCards.length).toBe(5);
  });

  test("Test render after Gender Filter", async () => {
    render(<Pets />);
    await screen.findAllByRole("article");
    fireEvent.change(screen.getByLabelText(/Gender/i), {
      target: { value: "male" },
    });
    const maleCards = await screen.findAllByRole("article");
    expect(maleCards.length).toBe(2);
  });

  test("Test render after Favoured Filter", async () => {
    render(<Pets />);
    await screen.findAllByRole("article");

    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "favoured" },
    });
    let favouredCards = await screen.findAllByRole("article");
    expect(favouredCards.length).toBe(2);

    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "not favoured" },
    });
    let notFavouredCards = await screen.findAllByRole("article");
    expect(notFavouredCards.length).toBe(3);

    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "any" },
    });
    let allCards = await screen.findAllByRole("article");
    expect(allCards.length).toBe(5);
  });
});
