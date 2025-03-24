import { SevaOpportunitiesProps } from "./seva-opportunities";
import { Radio } from "./ui/radio-group/radio";
import { Table } from "./ui/table/table";
import { TableBody } from "./ui/table/table-body";
import { TableCell } from "./ui/table/table-cell";
import { TableHead } from "./ui/table/table-head";
import { TableRow } from "./ui/table/table-row";

interface SevaTableProps extends Pick<SevaOpportunitiesProps, "eventSevas"> {
  selectedItems: Set<number>;
  setSelectedItems: (items: Set<number>) => void;
  amount: number;
}

export const SevaTable = ({
  eventSevas,
  selectedItems,
  setSelectedItems,
  amount,
}: SevaTableProps) => {
  const addItem = (id: number) => {
    const updatedItems = new Set(selectedItems);
    updatedItems.add(id);

    setSelectedItems(updatedItems);
  };

  const removeItem = (id: number) => {
    const updatedItems = new Set(selectedItems);
    updatedItems.delete(id);

    setSelectedItems(updatedItems);
  };

  return (
    <Table>
      <TableHead className="bg-accent text-center">
        <TableRow className="grid grid-cols-[1.6fr_0.4fr]">
          <TableCell
            component="th"
            className="border-0 text-start text-[#ede7e3]"
          >
            Sponsorship Option
          </TableCell>
          <TableCell
            component="th"
            className="border-0 text-start text-[#ede7e3]"
            align="end"
          >
            Amount
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {eventSevas.map((eventSeva) => {
          const isSelected = selectedItems.has(eventSeva.id);

          const handleSelectItem = () => {
            if (!isSelected) {
              addItem(eventSeva.id);
            } else {
              removeItem(eventSeva.id);
            }
          };

          return (
            <TableRow
              key={eventSeva.id}
              className="grid grid-cols-[1.6fr_0.4fr]"
            >
              <TableCell component="td" className="border-0">
                <Radio
                  className="border-accent"
                  text={
                    <span className="font-cinzel !font-bold text-black">
                      {eventSeva?.Title}
                    </span>
                  }
                  checked={isSelected}
                  onClick={handleSelectItem}
                  onChange={() => {}}
                />
              </TableCell>
              <TableCell component="td" className="border-0" align="end">
                <span className="font-cinzel text-lg text-black">
                  ${eventSeva.Price}
                </span>
              </TableCell>
            </TableRow>
          );
        })}
        {selectedItems.size > 0 && (
          <TableRow>
            <TableCell component="td" className="border-0 py-2" align="start">
              <div className="flex w-full items-center justify-between">
                <span className="font-satoshi-regular text-sm text-primary-light text-black">
                  Total Price
                </span>
                <span className="font-ptserif text-2xl font-bold text-accent md:mr-6 sm:mr-2">
                  ${amount}
                </span>
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
