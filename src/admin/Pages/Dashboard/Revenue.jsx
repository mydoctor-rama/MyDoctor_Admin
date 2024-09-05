import React from 'react';
import "react-datepicker/dist/react-datepicker.css";
import { Chart } from "react-google-charts";


function Revenue() {

    return (
        <>
            <div className="wg-box">
                <div className="flex items-center justify-between">
                    <h5>Cetagory Visits</h5>
                </div>
                <div className="flex flex-wrap gap40">
                    <div>
                        <div className="mb-3">
                            <div className="block-legend">
                                <div className="dot t1"></div>
                                <div className="text-tiny">Category</div>
                            </div>
                        </div>
                        <div className="flex items-center gap10">
                            <h4>37,802</h4>
                            <div className="box-icon-trending up">
                                <i className="icon-trending-up"></i>
                                <div className="body-title number">0.96%</div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="mb-3">
                            <div className="block-legend">
                                <div className="dot t3"></div>
                                <div className="text-tiny">Sub-Category</div>
                            </div>
                        </div>
                        <div className="flex items-center gap10">
                            <h4>28,305</h4>
                            <div className="box-icon-trending up">
                                <i className="icon-trending-up"></i>
                                <div className="body-title number">0.56%</div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* chart */}
                <Chart
                    chartType="BarChart"
                    data={[["Age", "Weight"], [4, 5.5], [8, 12]]}
                    width="100%"
                    height="250px"
                    legendToggle
                />
            </div>
        </>
    )
}

export default Revenue