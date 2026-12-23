/** Shown whenever checkout is not taking real money. */
export function CheckoutNotice({ demo, sandbox }: { demo: boolean; sandbox: boolean }) {
  if (!demo && !sandbox) return null;
  return (
    <p role="status" className="mb-8 rounded-2xl border-2 border-dashed border-royal bg-white px-5 py-4 text-center font-semibold text-royal">
      {demo ? "Demo checkout: no payment is taken and no order is placed. Square will be connected before launch." : "Square test mode: use Square's test cards only. No real money is charged."}
    </p>
  );
}
