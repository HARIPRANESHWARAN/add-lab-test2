import { useState } from "react";
import "./App.css";

function App() {
  const [testName, setTestName] = useState("");
  const [description, setDescription] = useState("");
  const [subTests, setSubTests] = useState([]);
  const addSubTest = () => {
    setSubTests([...subTests, { name: "", subCategories: [] }]);
  };

  const updateSubTest = (index, value) => {
    const updated = [...subTests];
    updated[index].name = value;
    setSubTests(updated);
  };

  const deleteSubTest = (index) => {
    setSubTests(subTests.filter((_, i) => i !== index));
  };

  const addSubCategory = (stIndex) => {
    const updated = [...subTests];
    updated[stIndex].subCategories.push({
      name: "",
      options: []
    });
    setSubTests(updated);
  };

  const updateSubCategory = (stIndex, scIndex, value) => {
    const updated = [...subTests];
    updated[stIndex].subCategories[scIndex].name = value;
    setSubTests(updated);
  };

  const deleteSubCategory = (stIndex, scIndex) => {
    const updated = [...subTests];
    updated[stIndex].subCategories =
      updated[stIndex].subCategories.filter(
        (_, i) => i !== scIndex
      );
    setSubTests(updated);
  };

  const addOption = (stIndex, scIndex) => {
    const updated = [...subTests];
    updated[stIndex].subCategories[scIndex].options.push("");
    setSubTests(updated);
  };

  const addOptionFromSubTest = (stIndex) => {
    const updated = [...subTests];

    if (updated[stIndex].subCategories.length === 0) {
      updated[stIndex].subCategories.push({
        name: "",
        options: [""]
      });
    } else {
      updated[stIndex].subCategories[0].options.push("");
    }

    setSubTests(updated);
  };

  const updateOption = (stIndex, scIndex, opIndex, value) => {
    const updated = [...subTests];
    updated[stIndex].subCategories[scIndex].options[opIndex] =
      value;
    setSubTests(updated);
  };

  const deleteOption = (stIndex, scIndex, opIndex) => {
    const updated = [...subTests];
    updated[stIndex].subCategories[scIndex].options =
      updated[stIndex].subCategories[scIndex].options.filter(
        (_, i) => i !== opIndex
      );
    setSubTests(updated);
  };

  return (
    <div className="modal">
      <div className="modal-header">
        <h3>Add Lab Test</h3>
        <span className="close-btn">×</span>
      </div>

      <div className="modal-body">
        <label className="label">Test Name:</label>
        <input
          className="input"
          placeholder="e.g. Complete Blood Count"
          value={testName}
          onChange={(e) => setTestName(e.target.value)}
        />

        <label className="label">Category</label>

        {subTests.map((st, stIndex) => (
          <div key={stIndex} className="sub-test">
            <div className="row">
              <input
                className="input"
                placeholder="Enter Sub Test"
                value={st.name}
                onChange={(e) =>
                  updateSubTest(stIndex, e.target.value)
                }
              />

              <button
                className="btn btn-blue"
                onClick={() => addSubCategory(stIndex)}
              >
                + Sub Category
              </button>

              <button
                className="btn btn-grey"
                onClick={() => addOptionFromSubTest(stIndex)}
              >
                + Option
              </button>

              <button
                className="btn btn-red"
                onClick={() => deleteSubTest(stIndex)}
              >
                X
              </button>
            </div>

            {st.subCategories.map((sc, scIndex) => (
              <div key={scIndex} className="nested">
                <div className="row">
                  <input
                    className="input"
                    placeholder="Enter Sub Category"
                    value={sc.name}
                    onChange={(e) =>
                      updateSubCategory(
                        stIndex,
                        scIndex,
                        e.target.value
                      )
                    }
                  />

                  <button
                    className="btn btn-red"
                    onClick={() =>
                      deleteSubCategory(stIndex, scIndex)
                    }
                  >
                    X
                  </button>
                </div>

                {sc.options.map((op, opIndex) => (
                  <div key={opIndex} className="nested row">
                    <input
                      className="input"
                      placeholder="Enter Option"
                      value={op}
                      onChange={(e) =>
                        updateOption(
                          stIndex,
                          scIndex,
                          opIndex,
                          e.target.value
                        )
                      }
                    />

                    <button
                      className="btn btn-red"
                      onClick={() =>
                        deleteOption(
                          stIndex,
                          scIndex,
                          opIndex
                        )
                      }
                    >
                      X
                    </button>
                  </div>
                ))}

                <button
                  className="btn btn-grey nested"
                  onClick={() =>
                    addOption(stIndex, scIndex)
                  }
                >
                  + Option
                </button>
              </div>
            ))}
          </div>
        ))}

        <button className="btn btn-green" onClick={addSubTest}>
          Add Sub Test
        </button>

        <label className="label" style={{ marginTop: "15px" }}>
          Description
        </label>
        <textarea
          className="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="modal-footer">
        <button className="btn btn-outline">Close</button>
        <button className="btn btn-blue">Add Lab Test</button>
      </div>
    </div>
  );
}

export default App;
